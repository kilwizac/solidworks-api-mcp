---
type: property
interface: ITriadManipulator
member: XAxis
returns: MathVector
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [ui]
readonly: false
---

# ITriadManipulator.XAxis

Gets or sets the x axis for this triad manipulator.

## Signature

```csharp
MathVector XAxis {get; set;}
```

## Return Value

IMathVector

## Remarks

To update the position of the manipulator, call ITriadManipulator::UpdatePosition. Moving the triad manipulator to the location set by this property is done by the handler.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `ITriadManipulator.UpdatePosition`
- `ITriadManipulator.Origin`
- `ITriadManipulator.YAxis`
- `ITriadManipulator.ZAxis`
