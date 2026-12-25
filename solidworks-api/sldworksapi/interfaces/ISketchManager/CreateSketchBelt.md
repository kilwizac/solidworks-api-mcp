---
type: method
interface: ISketchManager
member: CreateSketchBelt
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
---

# ISketchManager.CreateSketchBelt

Creates a sketch belt feature.

## Signature

```csharp
System.Boolean CreateSketchBelt(System.Double Length, System.Double Thickness, System.Int32 Engage, System.Int32 PulleyCount, System.Int32 Side1, System.Int32 Side2, System.Int32 Side3, System.Int32 Side4, System.Int32 Side5, System.Int32 Side6, System.Int32 Side7, System.Int32 Side8, System.Int32 Side9, System.Int32 Side10, System.Int32 Side11, System.Int32 Side12)
```

## Parameters

- `Length` (System.Double): Length of the belt
- `Thickness` (System.Double): Thickness of the belt
- `Engage` (System.Int32): 1 to engage the belt, 0 to not
- `PulleyCount` (System.Int32): Number of pulley components
- `Side1` (System.Int32):

  Place the belt for the corresponding pulley component:
  - 0 = inside
  - 1 = outside
- `Side2` (System.Int32):

  Place the belt for the corresponding pulley component:
  - 0 = inside
  - 1 = outside
- `Side3` (System.Int32):

  Place the belt for the corresponding pulley component:
  - 0 = inside
  - 1 = outside
- `Side4` (System.Int32):

  Place the belt for the corresponding pulley component:
  - 0 = inside
  - 1 = outside
- `Side5` (System.Int32):

  Place the belt for the corresponding pulley component:
  - 0 = inside
  - 1 = outside
- `Side6` (System.Int32):

  Place the belt for the corresponding pulley component:
  - 0 = inside
  - 1 = outside
- `Side7` (System.Int32):

  Place the belt for the corresponding pulley component:
  - 0 = inside
  - 1 = outside
- `Side8` (System.Int32):

  Place the belt for the corresponding pulley component:
  - 0 = inside
  - 1 = outside
- `Side9` (System.Int32):

  Place the belt for the corresponding pulley component:
  - 0 = inside
  - 1 = outside
- `Side10` (System.Int32):

  Place the belt for the corresponding pulley component:
  - 0 = inside
  - 1 = outside
- `Side11` (System.Int32):

  Place the belt for the corresponding pulley component:
  - 0 = inside
  - 1 = outside
- `Side12` (System.Int32):

  Place the belt for the corresponding pulley component:
  - 0 = inside
  - 1 = outside

## Return Value

True the belt is created, false if not

## Remarks

The order of the sides corresponds to the order of the pulleys in the selection list. For example Side1 indicates on which side of the first pulley component in the selection list you want the belt placed. If only four pulley components exist in the sketch, then Side5 - Side12 are ignored. This method limits you to 12 pulleys.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0
