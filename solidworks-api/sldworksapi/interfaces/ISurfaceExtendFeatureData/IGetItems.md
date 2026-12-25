---
type: method
interface: ISurfaceExtendFeatureData
member: IGetItems
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [features]
---

# ISurfaceExtendFeatureData.IGetItems

Gets the extended faces and edges for this surface-extend feature.

## Signature

```csharp
System.Object IGetItems(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of extended items

## Return Value

- in-process, unmanaged C++: Pointer to an array extended items (faces and edges) of size Count

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Call ISurfaceExtendFeatureData::GetItemsCount before calling this method.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

## See Also

- `ISurfaceExtendFeatureData.ISetItems`
- `ISurfaceExtendFeatureData.Items`
