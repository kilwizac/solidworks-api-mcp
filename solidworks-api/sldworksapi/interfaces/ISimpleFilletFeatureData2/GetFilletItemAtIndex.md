---
type: method
interface: ISimpleFilletFeatureData2
member: GetFilletItemAtIndex
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
---

# ISimpleFilletFeatureData2.GetFilletItemAtIndex

Gets the fillet item at the specified index.

## Signature

```csharp
System.Object GetFilletItemAtIndex(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): Index of fillet item

## Return Value

Fillet item: edge, face, loop, or NULL if the operation fails

## Remarks

Call ISimpleFilletFeatureData2::FilletItemsCount before calling this method to determine the value for Index.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ISimpleFilletFeatureData2.GetRadius`
- `ISimpleFilletFeatureData2.SetRadius`
- `ISimpleFilletFeatureData2.GetConicRhoOrRadius`
- `ISimpleFilletFeatureData2.SetConicRhoOrRadius`
