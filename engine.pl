:- encoding(utf8).
:- use_module(library(apply)).
:- use_module(library(lists)).
:- use_module(library(error)).
:- use_module(library(http/json)).
:- use_module(library(porter_stem)).
:- use_module(library(time)).
:- use_module(library(unicode)).
:- op(1150, fx, ask).
:- dynamic production/2, clause_syn/2, query/2, initial/2, rime/2,
           selected/2, raw/2, conflict/5, exercise/3, review/2.
:- initialization(main, main).

main :-
    set_stream(user_input, encoding(utf8)),
    set_stream(user_output, encoding(utf8)),
    catch((run -> true ; throw(invalid_program)), E,
          (print_message(error,E), halt(1))).

run :-
    json_read_dict(current_input,D,[value_string_as(atom)]),
    maplist(load_pair(initial),D.initials),
    maplist(load_pair(raw),D.rows),
    maplist(load_pair(selected),D.selected),
    append(D.selected,D.variants,All), sort(All,Unique),
    maplist(load_pair(rime),Unique),
    forall(member([K,V,A,B,Src],D.conflicts),assertz(conflict(K,V,A,B,Src))),
    (get_dict(exercises,D,Items) ->
      forall(member([N,Part,A],Items),assertz(exercise(N,Part,A))),
      maplist(load_pair(review),D.reviews)
    ; true),
    setup_call_cleanup(open_string(D.source,S), read_program(S),close(S)),
    (query(_,_) -> true ; throw(no_queries)),
    forall(query(G,_),validate(G)),
    forall(clause_syn(_,B),validate(B)),
    forall(production(_,Body),validate_body(Body)),
    forall(query(Q,Vars),call_with_time_limit(5,answer(Q,Vars))).

load_pair(Name,[X,Y]) :- T=..[Name,X,Y], assertz(T).

% Terms are data. Never consult a .syn file or call a user-supplied goal.
read_program(S) :-
    read_term(S,T,[variable_names(Vars),syntax_errors(error)]),
    ( T == end_of_file -> (at_end_of_stream(S) -> true ; throw(unexpected_eof))
    ; (acyclic_term(T),nonvar(T),statement(T,Vars) -> read_program(S)
      ; throw(invalid_statement(T))) ).

head_ok(T) :- compound(T), functor(T,F,_), atom(F), atom_chars(F,[C|_]), char_type(C,lower).
statement(ask Q,Vars) :- !, goals_ok(Q), assertz(query(Q,Vars)).
statement((H --> B),_) :- !, head_ok(H), body_ok(B), assertz(production(H,B)).
statement((H :- B),_) :- !, head_ok(H), goals_ok(B), assertz(clause_syn(H,B)).
statement(H,_) :- head_ok(H), ground(H), assertz(clause_syn(H,true)).
goals_ok(G) :- nonvar(G), (G=(A,B) -> goals_ok(A),goals_ok(B) ; head_ok(G)).
body_ok(G) :- nonvar(G), (G=(A,B) -> body_ok(A),body_ok(B)
    ; is_list(G) -> true ; head_ok(G) ; atom(G)).

validate(true) :- !.
validate((A,B)) :- !, validate(A),validate(B).
validate(G) :-
    functor(G,F,N),functor(P,F,N),
    (memberchk(F/N,[exercise/3,review/2,parse/2,tokens/2,raw/2,rime/2,selected/2,conflict/5,
                    different/2,candidate/2,tone/2,cvnss/2,trit/4,symbol/4,code_trits/2])
    -> true ; clause_syn(P,_) -> true ; throw(undefined_predicate(F/N))).
validate_body((A,B)) :- !,validate_body(A),validate_body(B).
validate_body(T) :- is_list(T), !.
validate_body(syllable(_,_,_)) :- !.
validate_body(T) :-
    functor(T,F,N),functor(P,F,N),
    (production(P,_) -> true ; throw(undefined_grammar(F/N))).

answer(Q,Vars) :-
    findnsols(1001,Dict,(solve(Q,128),bindings(Vars,Dict)),Rows), !,
    (length(Rows,1001) -> throw(too_many_answers(Q)) ; true),
    term_string(Q,Label,[variable_names(Vars),quoted(true)]),
    json_write_dict(current_output,_{query:Label,answers:Rows},[width(0)]),nl.
bindings(Vars,D) :- maplist(binding,Vars,Pairs),dict_pairs_sorted(Pairs,D).
dict_pairs_sorted(Pairs,D) :- keysort(Pairs,Sorted),dict_pairs(D,bindings,Sorted).
binding(K=V,K-W) :- (atom(V) ; number(V)), !, W=V.
binding(K=V,K-W) :- term_string(V,W,[quoted(true),numbervars(true)]).

depth(N,M) :- (N>0 -> M is N-1 ; throw(depth_limit)).
solve(true,_) :- !.
solve((A,B),N) :- !, solve(A,N),solve(B,N).
solve(parse(Text,Tree),N) :- !, tokens(Text,Ts),phrase(expand_syn(Tree,N),Ts).
solve(tokens(Text,Ts),_) :- !, tokens(Text,Ts).
solve(exercise(N,P,A),_) :- !, exercise(N,P,A).
solve(review(N,A),_) :- !, review(N,A).
solve(raw(A,B),_) :- !, raw(A,B).
solve(rime(A,B),_) :- !, rime(A,B).
solve(selected(A,B),_) :- !, selected(A,B).
solve(conflict(K,V,A,B,Src),_) :- !, conflict(K,V,A,B,Src).
solve(different(A,B),_) :- !, must_be(ground,A-B), A \== B.
solve(candidate(W,C),_) :- !, candidate(W,C,_,_).
solve(tone(W,T),_) :- !, tone(W,T).
solve(cvnss(W,C),_) :- !, cvnss(W,C).
solve(trit(I,A,B,C),_) :- !, trit(I,A,B,C).
solve(symbol(S,A,B,C),_) :- !, symbol(S,A,B,C).
solve(code_trits(Code,T),_) :- !, atom_chars(Code,Chars),maplist(triple,Chars,T).
solve(G,N) :-
    depth(N,M),
    clause_syn(H,B),unify_with_occurs_check(G,H),solve(B,M).

tokens(Text,Ts) :- must_be(atomic,Text),unicode_nfc(Text,A),downcase_atom(A,L),tokenize_atom(L,Ts).

expand_syn(G,N) --> {nonvar(G),G=(A,B)}, !, expand_syn(A,N),expand_syn(B,N).
expand_syn(T,_) --> {is_list(T)}, !, terminals(T).
expand_syn(H,_) --> {nonvar(H),H=syllable(W,C,T)}, !,
    [W], {atom(W),cvnss(W,C),tone(W,T)}.
expand_syn(H,N) --> {depth(N,M),production(P,B),unify_with_occurs_check(H,P)}, expand_syn(B,M).

terminals([]) --> [].
terminals([X|Xs]) --> [X], terminals(Xs).

% Enumerate candidates, preserving onset ambiguity. Inputs are lowercase.
cvnss(W,C) :- candidate(W,C,I,R), compatible(I,R).
candidate(W,C,'',W) :- rime(W,C).
candidate(W,C,I,R) :-
    initial(I,J),
    (nonvar(W) -> atom_concat(I,R,W) ; true),
    (nonvar(C) -> atom_concat(J,K,C) ; true),
    rime(R,K),atom_concat(I,R,W),atom_concat(J,K,C).

% Local spelling constraints only. A dictionary may further narrow the relation.
compatible(I,R) :-
    unicode_nfd(R,D),atom_codes(D,[First|Rest]),
    (memberchk(I,[ngh,gh,k]) -> memberchk(First,[101,105])
    ; memberchk(I,[ng,g,c]) -> \+memberchk(First,[101,105])
    ; true),
    (Rest=[101|_] -> (I=='' -> First=\=105 ; I==qu -> true ; First=\=121)
    ; true).

tone(W,T) :-
    must_be(atom,W), unicode_nfd(W,D),atom_codes(D,Codes),
    (member(M,Codes),memberchk(M-Name,[768-huyen,769-sac,771-nga,777-hoi,803-nang])
    -> T=Name ; T=ngang).

trit(I,A,B,C) :-
    between(-1,1,A),between(-1,1,B),between(-1,1,C),
    I is 9*A+3*B+C+13.
symbol(S,A,B,C) :-
    atom_chars('abcdefghijklmnopqrstuvwxyz_',L),
    nth0(I,L,S),trit(I,A,B,C).
triple(S,t(A,B,C)) :- symbol(S,A,B,C).
