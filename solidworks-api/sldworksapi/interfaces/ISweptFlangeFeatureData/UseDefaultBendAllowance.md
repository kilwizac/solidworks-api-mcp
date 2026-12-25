---
type: property
interface: ISweptFlangeFeatureData
member: UseDefaultBendAllowance
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2021 SP0
categories: [features]
readonly: false
---

# ISweptFlangeFeatureData.UseDefaultBendAllowance

Gets or sets whether to use the bend allowance from the original sheet metal feature in this swept flange feature.

## Signature

```csharp
System.Boolean UseDefaultBendAllowance {get; set;}
```

## Return Value

True to use the default bend allowance, false to use a custom bend allowance (see Remarks)

## Remarks

For cylindrical/conical swept flanges, this property is valid only during creation.

If this property is false, then use ISweptFlangeFeatureData::GetCustomBendAllowance and ISweptFlangeFeatureData::SetCustomBendAllowance to get and set a custom bend allowance.

## Availability

SOLIDWORKS 2021 SP0 and later

## Examples

- [ISweptFlangeFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISweptFlangeFeatureData.html)
