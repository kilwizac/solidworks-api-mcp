---
type: method
interface: ITitleBlock
member: SetExtents
returns: void
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [drawings]
---

# ITitleBlock.SetExtents

Sets the coordinates on the drawing sheet format that define the extens of the title blcok.

## Signature

```csharp
void SetExtents(System.Double XUpperLeft, System.Double YUpperLeft, System.Double XLowerRight, System.Double YLowerRight)
```

## Parameters

- `XUpperLeft` (System.Double): X upper-left coordinate
- `YUpperLeft` (System.Double): Y upper-left coordinate
- `XLowerRight` (System.Double): X lower-right coordinate
- `YLowerRight` (System.Double): Y lower-right coordinate

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `ITitleBlock.GetExtents`
