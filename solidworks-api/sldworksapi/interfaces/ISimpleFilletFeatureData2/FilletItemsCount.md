---
type: property
interface: ISimpleFilletFeatureData2
member: FilletItemsCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
readonly: true
---

# ISimpleFilletFeatureData2.FilletItemsCount

Gets the number of fillets for this simple fillet feature.

## Signature

```csharp
System.Int32 FilletItemsCount {get;}
```

## Return Value

Number of fillets

## Remarks

This method returns -1 if this simple fillet feature is not multiple radius.

## Availability

SOLIDWORKS 2001Plus SP0 and later

## Examples

- [ISimpleFilletFeatureData2](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.ISimpleHoleFeatureData2.html)

## See Also

- `ISimpleFilletFeatureData2.GetFilletItemAtIndex`
- `ISimpleFilletFeatureData2.IGetFilletItemAtIndex`
- `ISimpleFilletFeatureData2.GetRadius`
- `ISimpleFilletFeatureData2.IGetRadius`
- `ISimpleFilletFeatureData2.ISetRadius`
- `ISimpleFilletFeatureData2.SetRadius`
