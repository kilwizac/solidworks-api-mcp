---
type: property
interface: ITriadManipulator
member: Origin
returns: MathPoint
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [ui]
readonly: false
---

# ITriadManipulator.Origin

Gets or sets the origin for this triad manipulator.

## Signature

```csharp
MathPoint Origin {get; set;}
```

## Return Value

IMathPoint

## Remarks

To update the position of the manipulator, call ITriadManipulator::UpdatePosition. Moving the triad manipulator to the location set by this property is done by the handler.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

See the ITriadManipulator examples.

## See Also

- `ITriadManipulator.UpdatePosition`
- `ITriadManipulator.XAxis`
- `ITriadManipulator.YAxis`
- `ITriadManipulator.ZAxis`
