from lay2 import *
import math
balloon=[('turn',-110,140),('turn',220,190),('turn',-110,140)]
R,Er=loop(820,240,1,legA=[(300,-35,160,60)],endC=[(5,balloon)],legB=[])
L,El=loop(700,180,-1,legA=[(260,35,150,40)],endC=[(60,-40,140,30)],legB=[])
print('end straights',round(Er),round(El))
PR,er,hr=walk(R,-AL);PL,el,hl=walk(L,hr,er)
print('closure',[round(c,1) for c in er],[round(c,1) for c in el],round(math.degrees(hl)))
check_plot(PR+PL,'out_crossroads.png')
