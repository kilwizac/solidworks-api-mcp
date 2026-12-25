---
type: method
interface: ITriadManipulator
member: UpdatePosition
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [ui]
---

# ITriadManipulator.UpdatePosition

Updates the position of this triad manipulator.

## Signature

```csharp
System.Boolean UpdatePosition()
```

## Return Value

True if the position of the triad manipulator is updated, false if not

## Remarks

After setting any of these properties, call this method to update the position of the triad manipulator:
- ITriadManipulator::Origin
- ITriadManipulator::XAxis
- ITriadManipulator::YAxis
- ITriadManipulator::ZAxis

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `ITriadManipulator.DoNotShow`
