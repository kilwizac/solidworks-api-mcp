---
type: method
interface: ILinearPatternFeatureData
member: GetInstanceToVaryOptions
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2021 SP0
categories: [features]
---

# ILinearPatternFeatureData.GetInstanceToVaryOptions

Gets the options for varying the spacing of pattern instances in this linear pattern feature.

## Signature

```csharp
System.Object GetInstanceToVaryOptions()
```

## Return Value

IInstanceToVaryOptions

## Remarks

This method is valid only if ILinearPatternFeatureData::InstancesToVary is true.

## Availability

SOLIDWORKS 2021 SP0 and later

## Examples

- [IInstanceToVaryOptions](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IInstanceToVaryOptions.html)

## See Also

- `ILinearPatternFeatureData.SetInstanceToVaryOptions`
