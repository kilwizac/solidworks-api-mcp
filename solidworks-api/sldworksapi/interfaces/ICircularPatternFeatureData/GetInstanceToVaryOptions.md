---
type: method
interface: ICircularPatternFeatureData
member: GetInstanceToVaryOptions
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2021 SP0
categories: [features]
---

# ICircularPatternFeatureData.GetInstanceToVaryOptions

Gets the options for varying the spacing of pattern instances in this circular pattern feature.

## Signature

```csharp
System.Object GetInstanceToVaryOptions()
```

## Return Value

IInstanceToVaryOptions

## Remarks

This method is valid only if ICircularPatternFeatureData::InstancesToVary is true.

## Availability

SOLIDWORKS 2021 FCS, Revision Number 29

## See Also

- `ICircularPatternFeatureData.SetInstanceToVaryOptions`
