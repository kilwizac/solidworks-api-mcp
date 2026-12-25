---
type: method
interface: IDimPatternFeatureData
member: GetInstanceIndex
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features]
---

# IDimPatternFeatureData.GetInstanceIndex

Gets the index of the pattern instance in the FeatureManager design tree in the variable pattern feature.

## Signature

```csharp
System.Int32 GetInstanceIndex(System.String InstanceName)
```

## Parameters

- `InstanceName` (System.String): Name of the pattern instance (see Remarks)

## Return Value

Index of InstanceName in the FeatureManager design tree

## Remarks

Use IDimPatternFeatureData::GetInstanceNameByIndex to get InstanceName.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## See Also

- `IDimPatternFeatureData.GetInstanceCount`
