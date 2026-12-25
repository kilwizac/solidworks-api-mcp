---
type: method
interface: IDimension
member: GetReferencePointsCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004
categories: [dimensions, documents]
---

# IDimension.GetReferencePointsCount

Gets the number of reference points for this dimension.

## Signature

```csharp
System.Int32 GetReferencePointsCount()
```

## Return Value

Number of dimension reference points

## Remarks

Call this method before calling IDimension::IGetReferencePoints.

## Availability

SOLIDWORKS 2004 Revision Number 12.0

## See Also

- `IDimension.ISetReferencePoints`
- `IDimension.ReferencePoints`
