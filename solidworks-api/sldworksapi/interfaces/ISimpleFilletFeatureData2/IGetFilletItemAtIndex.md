---
type: method
interface: ISimpleFilletFeatureData2
member: IGetFilletItemAtIndex
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
---

# ISimpleFilletFeatureData2.IGetFilletItemAtIndex

Gets the fillet item at the specified index.

## Signature

```csharp
System.Object IGetFilletItemAtIndex(System.Int32 Index)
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

- `ISimpleFilletFeatureData2.IGetRadius`
- `ISimpleFilletFeatureData2.ISetRadius`
- `ISimpleFilletFeatureData2.IGetConicRhoOrRadius`
- `ISimpleFilletFeatureData2.ISetConicRhoOrRadius`
