---
type: method
interface: IDimPatternFeatureData
member: SetInstanceSuppressStateByName
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features]
---

# IDimPatternFeatureData.SetInstanceSuppressStateByName

Sets whether a pattern instance with the specified name is suppressed in this variable pattern feature.

## Signature

```csharp
System.String SetInstanceSuppressStateByName(System.String InstanceName, System.Boolean SuppressState)
```

## Parameters

- `InstanceName` (System.String): Name of pattern instance to suppress (see Remarks)
- `SuppressState` (System.Boolean): True if the pattern instance is suppressed, false if not

## Return Value

| If the pattern instance is... | Then Return Value is an... |
|---|---|
| Suppressed | Empty string indicating success |
| Not suppressed | Error string |

## Remarks

Use IDimPatternFeatureData::GetInstanceNameByIndex to get InstanceName.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## See Also

- `IDimPatternFeatureData.GetInstanceSuppressStateByName`
- `IDimPatternFeatureData.GetInstanceSuppressStateByIndex`
- `IDimPatternFeatureData.SetInstanceSuppressStateByIndex`
