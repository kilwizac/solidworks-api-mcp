---
type: method
interface: IDatumOrigin
member: IGetAxisPoints2
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2005 SP1
categories: [dimensions]
---

# IDatumOrigin.IGetAxisPoints2

Gets the points that define the geometry of this datum origin.

## Signature

```csharp
System.Double IGetAxisPoints2()
```

## Return Value

- in-process, unmanaged C++: Pointer to an array of 8 doubles is 4 (X,Y) coordinates in drawing space:
  - The first coordinate (array items 0 and 1) is the start of the X leader portion of the symbol.
  - The second coordinate (array items 2 and 3) is the tip of the arrowhead on the X leader portion of the symbol.
  - The third coordinate (array items 4 and 5) is the start of the Y leader portion of the symbol.
  - The fourth coordinate (array items 6 and 7) is the tip of the arrowhead on the Y leader portion of the symbol.
- VBA, VB.NET, C#, and C++/CLI: Not supported

See In-process Methods for details about this type of method.

## Availability

SOLIDWORKS 2005 SP1, Revision Number 13.1

## See Also

- `IDatumOrigin.GetAxisPoints2`
- `IDatumOrigin.SetAxisPoints`
- `IDatumOrigin.ISetAxisPoints`
