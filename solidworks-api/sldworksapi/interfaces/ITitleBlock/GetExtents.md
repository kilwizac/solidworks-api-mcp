---
type: method
interface: ITitleBlock
member: GetExtents
returns: void
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [drawings]
---

# ITitleBlock.GetExtents

Gets the coordinates on the drawing sheet format that define the extents of the title block.

## Signature

```csharp
void GetExtents(ref System.Double XUpperLeft, ref System.Double YUpperLeft, ref System.Double XLowerRight, ref System.Double YLowerRight)
```

The help page gives `XLowerRight`, `XUpperLeft`, `YLowerRight` and `YUpperLeft` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `XUpperLeft` (System.Double): X upper-left coordinate
- `YUpperLeft` (System.Double): Y upper-left coordinate
- `XLowerRight` (System.Double): X lower-right coordinate
- `YLowerRight` (System.Double): Y lower-right coordinate

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `ITitleBlock.SetExtents`
