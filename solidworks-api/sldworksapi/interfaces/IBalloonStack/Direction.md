---
type: property
interface: IBalloonStack
member: Direction
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [dimensions]
readonly: false
---

# IBalloonStack.Direction

Gets or sets the direction of this balloon stack.

## Signature

```csharp
System.Int32 Direction {get; set;}
```

## Return Value

Balloon stacking direction as defined in swStackedBalloonDirection_e

## Remarks

f you specify an invalid valid for Direction, SOLIDWORKS does not change the balloon stack.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
