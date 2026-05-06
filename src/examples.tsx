import { Button } from '@mantine/core';
import { state } from './avatargerador';
import { changeEffect } from './helpers';

const newDances = {
"Palmas": `speed: 2

rightarm:CarryItem:dd-1
leftarm:CarryItem:dd1

rightarm:CarryItem
leftarm:CarryItem`,
"Passinho do Jamal": `# Mão esquerda
head:Default:dx2
torso:Move:dx2:frame0
leftarm:CarryItem:dx2
rightarm:Move:frame0:dx2
repeat: 2

# Mão esquerda
head:Default:dx2
torso:Move:dx2:frame0
leftarm:CarryItem:dy3:dx2
rightarm:Move:frame0:dx2
repeat: 1

# Mão esquerda
head:Default:dx2
torso:Move:dx2:frame0
leftarm:CarryItem:dx2
rightarm:Move:frame0:dx2
repeat: 3

head:Default:dy-1
torso:Move:dy-1:dx2:frame0
rightarm:Move:frame1:dx2
leftarm:Move:frame3:dx2

head:Default:dy-2
torso:Move:dy-2:dx1:frame0
rightarm:Move:frame2:dx1
leftarm:Move:frame2:dx1

head:Default:dy-1
torso:Move:dy-1
rightarm:Move:frame2
leftarm:Move:frame1

# Mão direita
head:Default:dx-2
torso:Move:dx-2:frame2
rightarm:CarryItem:dx-2
leftarm:Move:frame0:dx-2
repeat: 2

# Mão direita
head:Default:dx-2
torso:Move:dx-2:frame2
rightarm:CarryItem:dy3:dx-2
leftarm:Move:frame0:dx-2
repeat: 1

# Mão direita
head:Default:dx-2
torso:Move:dx-2:frame2
rightarm:CarryItem:dx-2
leftarm:Move:frame0:dx-2
repeat: 1

head:Default:dy-1
torso:Move:dy-1:dx-2:frame2
rightarm:Move:frame3:dx-2
leftarm:Move:frame1:dx-2

head:Default:dy-1
torso:Move:dy-1:dx-1:frame2
rightarm:Move:frame2:dx-1
leftarm:Move:frame2:dx-1

head:Default:dy-1
torso:Move:dy-1
rightarm:Move:frame1
leftarm:Move:frame3

# Mão esquerda
head:Default:dx2
torso:Move:dx2:frame0
leftarm:CarryItem:dx2
rightarm:Move:frame0:dx2
repeat: 2

# Mão esquerda
head:Default:dx2
torso:Move:dx2:frame0
leftarm:CarryItem:dy3:dx2
rightarm:Move:frame0:dx2
repeat: 1

# Mão esquerda
head:Default:dx2
torso:Move:dx2:frame0
leftarm:CarryItem:dx2
rightarm:Move:frame0:dx2
repeat: 3

head:Default:dy-1
torso:Move:dy-1:dx2:frame0
rightarm:Move:frame1:dx2
leftarm:Move:frame3:dx2

head:Default:dy-2
torso:Move:dy-2:dx1:frame0
rightarm:Move:frame2:dx1
leftarm:Move:frame2:dx1

head:Default:dy-1
torso:Move:dy-1
rightarm:Move:frame2
leftarm:Move:frame1

////////////////////////

# Mão direita
head:Default:dx-2
torso:Move:dx-2:frame2
rightarm:CarryItem:dx-2
leftarm:Move:frame0:dx-2
repeat: 2

head:Default:dy-1
torso:Move:dy-1:dx-2:frame2
rightarm:Move:frame3:dx-2
leftarm:Move:frame1:dx-2

head:Default:dy-1
torso:Move:dy-1:dx-1:frame2
rightarm:Move:frame2:dx-1
leftarm:Move:frame2:dx-1

head:Default:dy-1
torso:Move:dy-1
rightarm:Move:frame1
leftarm:Move:frame3

# Mão esquerda
head:Default:dx2
torso:Move:dx2:frame0
leftarm:CarryItem:dx2
rightarm:Move:frame0:dx2
repeat: 2

head:Default:dy-1
torso:Move:dy-1:dx2:frame0
rightarm:Move:frame1:dx2
leftarm:Move:frame3:dx2

head:Default:dy-2
torso:Move:dy-2:dx1:frame0
rightarm:Move:frame2:dx1
leftarm:Move:frame2:dx1

head:Default:dy-1
torso:Move:dy-1
rightarm:Move:frame2
leftarm:Move:frame1

@@@@@@@@@@@@@@@@@@@@@@@

# Mão direita
head:Default:dx-2
torso:Move:dx-2:frame2
rightarm:CarryItem:dx-2
leftarm:Move:frame0:dx-2
repeat: 2

# Mão direita
head:Default:dx-2
torso:Move:dx-2:frame2
rightarm:CarryItem:dy3:dx-2
leftarm:Move:frame0:dx-2
repeat: 1

# Mão direita
head:Default:dx-2
torso:Move:dx-2:frame2
rightarm:CarryItem:dx-2
leftarm:Move:frame0:dx-2
repeat: 2

head:Default:dy-1
torso:Move:dy-1:dx-2:frame2
rightarm:Move:frame3:dx-2
leftarm:Move:frame1:dx-2

head:Default:dy-1
torso:Move:dy-1:dx-1:frame2
rightarm:Move:frame2:dx-1
leftarm:Move:frame2:dx-1

head:Default:dy-1
torso:Move:dy-1
rightarm:Move:frame1
leftarm:Move:frame3

# Mão esquerda
head:Default:dx2
torso:Move:dx2:frame0
leftarm:CarryItem:dx2
rightarm:Move:frame0:dx2
repeat: 2

# Mão esquerda
head:Default:dx2
torso:Move:dx2:frame0
leftarm:CarryItem:dy3:dx2
rightarm:Move:frame0:dx2
repeat: 1

# Mão esquerda
head:Default:dx2
torso:Move:dx2:frame0
leftarm:CarryItem:dx2
rightarm:Move:frame0:dx2
repeat: 3

head:Default:dy-1
torso:Move:dy-1:dx2:frame0
rightarm:Move:frame1:dx2
leftarm:Move:frame3:dx2

head:Default:dy-2
torso:Move:dy-2:dx1:frame0
rightarm:Move:frame2:dx1
leftarm:Move:frame2:dx1

head:Default:dy-1
torso:Move:dy-1
rightarm:Move:frame2
leftarm:Move:frame1

# Mão direita
head:Default:dx-2
torso:Move:dx-2:frame2
rightarm:CarryItem:dx-2
leftarm:Move:frame0:dx-2
repeat: 2

# Mão direita
head:Default:dx-2
torso:Move:dx-2:frame2
rightarm:CarryItem:dy3:dx-2
leftarm:Move:frame0:dx-2
repeat: 1

# Mão direita
head:Default:dx-2
torso:Move:dx-2:frame2
rightarm:CarryItem:dx-2
leftarm:Move:frame0:dx-2
repeat: 3

head:Default:dy-1
torso:Move:dy-1:dx-2:frame2
rightarm:Move:frame3:dx-2
leftarm:Move:frame1:dx-2

head:Default:dy-1
torso:Move:dy-1:dx-1:frame2
rightarm:Move:frame2:dx-1
leftarm:Move:frame2:dx-1

head:Default:dy-1
torso:Move:dy-1
rightarm:Move:frame1
leftarm:Move:frame3


/////////////

# Mão esquerda
head:Default:dx2
torso:Move:dx2:frame0
leftarm:CarryItem:dx2
rightarm:Move:frame0:dx2
repeat: 2

head:Default:dy-1
torso:Move:dy-1:dx2:frame0
rightarm:Move:frame1:dx2
leftarm:Move:frame3:dx2

head:Default:dy-2
torso:Move:dy-2:dx1:frame0
rightarm:Move:frame2:dx1
leftarm:Move:frame2:dx1

head:Default:dy-1
torso:Move:dy-1
rightarm:Move:frame2
leftarm:Move:frame1

# Mão direita
head:Default:dx-2
torso:Move:dx-2:frame2
rightarm:CarryItem:dx-2
leftarm:Move:frame0:dx-2
repeat: 2

head:Default:dy-1
torso:Move:dy-1:dx-2:frame2
rightarm:Move:frame3:dx-2
leftarm:Move:frame1:dx-2

head:Default:dy-1
torso:Move:dy-1:dx-1:frame2
rightarm:Move:frame2:dx-1
leftarm:Move:frame2:dx-1

head:Default:dy-1
torso:Move:dy-1
rightarm:Move:frame1
leftarm:Move:frame3`,
"1D": `speed:1

// 1
default:dx-1
rightarm:Move:frame3
leftarm:Move:frame1
head::dx1:dy1
torso:Move:frame0

default:dx-1
rightarm:Move:frame3
leftarm:Move:frame1
head::dx1:dy1
torso:Move:frame0

// 2
rightarm:CarryItem:dy2
leftarm:CarryItem:dy2

rightarm:CarryItem:dy0
leftarm:CarryItem:dy0

// 3
default:dx1
rightarm:Move:frame3
leftarm:Move:frame1
head::dx-1:dy1
torso:Move:frame2

default:dx1
rightarm:Move:frame3
leftarm:Move:frame1
head::dx-1:dy1
torso:Move:frame2

//4
rightarm:CarryItem:dy2
leftarm:CarryItem:dy2

rightarm:CarryItem:dy0
leftarm:CarryItem:dy0`,
"John Cena": `speed:1

// 1
rightarm:CarryItem:frame3
leftarm:CarryItem:frame1
head::dx1:dy1

rightarm:CarryItem:frame3
leftarm:CarryItem:frame1
head::dx1:dy1

// 2
rightarm:CarryItem:dy2
leftarm:CarryItem:dy2

rightarm:CarryItem:dy0
leftarm:CarryItem:dy0

// 3
rightarm:CarryItem:frame3
leftarm:CarryItem:frame1
head::dx-1:dy1

rightarm:CarryItem:frame3
leftarm:CarryItem:frame1
head::dx-1:dy1

//4
rightarm:CarryItem:dy2
leftarm:CarryItem:dy2

rightarm:CarryItem:dy0
leftarm:CarryItem:dy0`,
"Olha a onda": `speed:2

default:dx-0
leftarm:CarryItem:dy2
rightarm:
torso:Move:frame0
head:

default:dx-1
leftarm:CarryItem:dy2
rightarm:
torso:Move:frame0
head:

default:dx-2
leftarm:CarryItem:dy0
rightarm:
torso:
head:

default:dx-3
leftarm:CarryItem:dy0
rightarm:
torso:
head:

default:dx-4
leftarm:CarryItem:dy2
rightarm:
torso:Move:frame0
head:

default:dx-5
leftarm:CarryItem:dy2
rightarm:
torso:Move:frame0
head:

default:dx-6
leftarm:CarryItem:dy0
rightarm:
torso:
head:

default:dx-7
leftarm:CarryItem:dy0
rightarm:
torso:
head:

// palma

default:dx-7
leftarm:CarryItem:dd1
rightarm:CarryItem:dd-1
torso:
head:

default:dx-7
leftarm:CarryItem:dd0
rightarm:CarryItem:dd0
torso:
head:

default:dx-7
leftarm:CarryItem:dd1
rightarm:CarryItem:dd-1
torso:
head:

default:dx-7
leftarm:CarryItem:dd0
rightarm:CarryItem:dd0
torso:
head:

// volta

default:dx-7
rightarm:CarryItem:dy2
leftarm:
torso:Move:frame2
head:

default:dx-6
rightarm:CarryItem:dy2
leftarm:
torso:Move:frame2
head:

default:dx-5
rightarm:CarryItem:dy0
leftarm:
torso:
head:

default:dx-4
rightarm:CarryItem:dy0
leftarm:
torso:
head:

default:dx-3
rightarm:CarryItem:dy2
leftarm:
torso:Move:frame2
head:

default:dx-2
rightarm:CarryItem:dy2
leftarm:
torso:Move:frame2
head:

default:dx-1
rightarm:CarryItem:dy0
leftarm:
torso:
head:

default:dx-0
rightarm:CarryItem:dy0
leftarm:
torso:
head:


// palma

default:dx-0
leftarm:CarryItem:dd1
rightarm:CarryItem:dd-1
torso:
head:

default:dx-0
leftarm:CarryItem:dd0
rightarm:CarryItem:dd0
torso:
head:

default:dx-0
leftarm:CarryItem:dd1
rightarm:CarryItem:dd-1
torso:
head:

default:dx-0
leftarm:CarryItem:dd0
rightarm:CarryItem:dd0
torso:
head:`,
"67": `speed:1

rightarm:CarryItem:dy-3
leftarm:CarryItem:dy0

rightarm:CarryItem:dy0
leftarm:CarryItem:dy-3`,
"Ombrinho": `speed:2

default:dx0
rightarm:CarryItem:dy2
leftarm:CarryItem:dy-2
torso:Move:frame0
head:

default:dx1
rightarm:CarryItem:dy-2
leftarm:CarryItem:dy2
torso:Move:frame2


default:dx3:dy-1
rightarm:CarryItem:dy2
leftarm:CarryItem:dy-2
torso:Move:frame0
head::dx4:dy-1
repeat:3

//

default:dx2
rightarm:CarryItem:dy-2
leftarm:CarryItem:dy2
torso:Move:frame2
head:

default:dx1
rightarm:CarryItem:dy2
leftarm:CarryItem:dy-2
torso:Move:frame0
head:

default:dx0:dy-1
rightarm:CarryItem:dy-2
leftarm:CarryItem:dy2
torso:Move:frame2
head::dx-2:dy-1
repeat:3
`,
"Juju on That Beat": `speed:2

default:dx0
rightarm:CarryItem:dy2
leftarm:CarryItem:dy-2
torso:
head:

default:dx1
rightarm:CarryItem:dy-2
leftarm:CarryItem:dy2
torso:
head:

default:dx3
rightarm:CarryItem:dy2
leftarm:CarryItem:dy-2
torso:Move:frame0
head::dx4
repeat:4

//

default:dx2
rightarm:CarryItem:dy-2
leftarm:CarryItem:dy2
torso:
head:

default:dx1
rightarm:CarryItem:dy2
leftarm:CarryItem:dy-2
torso:
head:

default:dx0
rightarm:CarryItem:dy-2
leftarm:CarryItem:dy2
torso:Move:frame2
head::dx-2
repeat:4`,
"Vira-vira": `speed:2

default:dd1
head:
torso:
rightarm:CarryItem
leftarm:Wave:frame1
repeat:2

default:dd1
head:
torso:
rightarm:CarryItem
leftarm:Wave:frame0
repeat:2
//

default:dd1:dy-4
head:
torso:
rightarm:CarryItem
leftarm:Wave

default:dd1:dy0
head:
torso:
rightarm:CarryItem
leftarm:Wave
//

default:dd0:dy-4
head:
torso:
rightarm:CarryItem
leftarm:Wave

default:dd0:dy0
head:
torso:
rightarm:CarryItem
leftarm:Wave
//

default:dd-1:dy-4
head:
torso:
rightarm:CarryItem
leftarm:Wave

default:dd-1:dy0
head:
torso:
rightarm:CarryItem
leftarm:Wave
//

default:dd-1:dy0
head:
torso:
rightarm:CarryItem
leftarm:Wave:frame1
repeat:2

default:dd-1:dy0
head:
torso:
rightarm:CarryItem
leftarm:Wave:frame0
repeat:2

///////////////////////////////////

default:dd-1:dy-4
head:
torso:
rightarm:CarryItem
leftarm:Wave

default:dd-1:dy0
head:
torso:
rightarm:CarryItem
leftarm:Wave
//

default:dd0:dy-4
head:
torso:
rightarm:CarryItem
leftarm:Wave

default:dd0:dy0
head:
torso:
rightarm:CarryItem
leftarm:Wave
//

default:dd1:dy-4
head:
torso:
rightarm:CarryItem
leftarm:Wave

default:dd1:dy0
head:
torso:
rightarm:CarryItem
leftarm:Wave
//
`,
};


export const Examples = () => {
  return (
      <Button.Group style={{flexWrap: "wrap", justifyContent: "center"}}>
        {Object.entries(newDances).map(([name, dance]) => (
          <Button key={name} variant="default" onClick={() => {
            state.text = dance;
            changeEffect(dance);
          }}>{name}</Button>
        ))}
      </Button.Group>
    );
}
