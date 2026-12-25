---
type: method
interface: IDatumTargetSym
member: GetTargetShape
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [dimensions]
---

# IDatumTargetSym.GetTargetShape

Gets the shape or style of the datum target area.

## Signature

```csharp
System.Int32 GetTargetShape()
```

## Return Value

Target area shape or style as defined in swDatumTargetAreaShape_e

## Remarks

Use IDatumTargetSym::SetTargetArea to set the shape of the target area.

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## See Also

- `IDatumTargetSym.GetDisplayTargetArea`
- `IDatumTargetSym.GetTargetAreaSize`
- `IDatumTargetSym.SetTargetArea`
