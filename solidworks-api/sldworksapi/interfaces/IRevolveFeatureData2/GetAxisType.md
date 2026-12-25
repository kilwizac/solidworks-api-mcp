---
type: method
interface: IRevolveFeatureData2
member: GetAxisType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# IRevolveFeatureData2.GetAxisType

Gets the type of axis of revolution for this revolve feature.

## Signature

```csharp
System.Int32 GetAxisType()
```

## Return Value

Type of axis as defined in swSelectType_e:
- swSelDATUMAXES
- swSelEDGES
- swSelSKETCHSEGS

## Availability

SOLIDWORKS 2005 SP0 and later

## Examples

- [Get Axis of Revolve Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Axis_of_Revolve_Feature_Example_VB.htm)

## See Also

- `IRevolveFeatureData2.Axis`
