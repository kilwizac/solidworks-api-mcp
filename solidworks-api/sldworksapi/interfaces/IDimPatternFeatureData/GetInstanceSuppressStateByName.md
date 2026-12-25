---
type: method
interface: IDimPatternFeatureData
member: GetInstanceSuppressStateByName
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features]
---

# IDimPatternFeatureData.GetInstanceSuppressStateByName

Gets whether the pattern instance with the specified name is suppressed in this variable pattern feature.

## Signature

```csharp
System.Boolean GetInstanceSuppressStateByName(System.String InstanceName)
```

## Parameters

- `InstanceName` (System.String): Name of the pattern instance (see Remarks)

## Return Value

True if the pattern instance is suppressed, false if not

## Remarks

Use IDimPatternFeatureData::GetInstanceNameByIndex to get InstanceName.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## See Also

- `IDimPatternFeatureData.SetInstanceSuppressStateByName`
- `IDimPatternFeatureData.GetInstanceSuppressStateByIndex`
- `IDimPatternFeatureData.SetInstanceSuppressStateByIndex`
