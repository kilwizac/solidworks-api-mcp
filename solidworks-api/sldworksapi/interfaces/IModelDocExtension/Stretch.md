---
type: method
interface: IModelDocExtension
member: Stretch
returns: void
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [core, ui]
---

# IModelDocExtension.Stretch

Stretch the selected entities.

## Signature

```csharp
void Stretch(System.Boolean KeepRelations, System.Double BaseX, System.Double BaseY, System.Double DestX, System.Double DestY)
```

## Parameters

- `KeepRelations` (System.Boolean): True to keep the sketch relations intact, false to sever them
- `BaseX` (System.Double): x coordinate of the base point
- `BaseY` (System.Double): y coordinate of the base point
- `DestX` (System.Double): x coordinate of the destination stretch
- `DestY` (System.Double): y coordinate of the destination of the stretch

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0
