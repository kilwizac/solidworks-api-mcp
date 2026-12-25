---
type: method
interface: IDatumOrigin
member: GetAxisPoints2
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2005 SP1
categories: [dimensions]
---

# IDatumOrigin.GetAxisPoints2

Gets the points that define the geometry of this datum origin.

## Signature

```csharp
System.Object GetAxisPoints2()
```

## Return Value

Array of 8 doubles (see Remarks)

## Remarks

The array of 8 doubles is 4 (X,Y) coordinates in drawing space:
- The first coordinate (array items 0 and 1) is the start of the X leader portion of the symbol.
- The second coordinate (array items 2 and 3) is the tip of the arrowhead on the X leader portion of the symbol.
- The third coordinate (array items 4 and 5) is the start of the Y leader portion of the symbol.
- The fourth coordinate (array items 6 and 7) is the tip of the arrowhead on the Y leader portion of the symbol.

## Availability

SOLIDWORKS 2005 SP1, Revision Number 13.1

## See Also

- `IDatumOrigin.IGetAxisPoints2`
- `IDatumOrigin.SetAxisPoints`
- `IDatumOrigin.ISetAxisPoints`
