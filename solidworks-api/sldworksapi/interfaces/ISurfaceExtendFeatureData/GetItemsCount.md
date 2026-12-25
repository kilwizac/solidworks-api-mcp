---
type: method
interface: ISurfaceExtendFeatureData
member: GetItemsCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [features]
---

# ISurfaceExtendFeatureData.GetItemsCount

Gets the number of extended faces and edges for this surface-extend feature.

## Signature

```csharp
System.Int32 GetItemsCount()
```

## Return Value

Number of extended items

## Remarks

Call this method before calling ISurfaceExtendFeatureData::IGetItems.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

## See Also

- `ISurfaceExtendFeatureData.ISetItems`
- `ISurfaceExtendFeatureData.Items`
