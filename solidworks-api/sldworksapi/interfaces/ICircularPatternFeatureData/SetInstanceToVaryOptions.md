---
type: method
interface: ICircularPatternFeatureData
member: SetInstanceToVaryOptions
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2021 SP0
categories: [features]
---

# ICircularPatternFeatureData.SetInstanceToVaryOptions

Sets the options for varying the spacing of pattern instances in this circular pattern feature.

## Signature

```csharp
System.Boolean SetInstanceToVaryOptions(System.Object InstancesToVaryObj)
```

## Parameters

- `InstancesToVaryObj` (System.Object): IInstanceToVaryOptions

## Return Value

True if options successfully set, false if not

## Remarks

This method is valid only if ICircularPatternFeatureData::InstancesToVary is true.

## Availability

SOLIDWORKS 2021 FCS, Revision Number 29

## See Also

- `ICircularPatternFeatureData.GetInstanceToVaryOptions`
