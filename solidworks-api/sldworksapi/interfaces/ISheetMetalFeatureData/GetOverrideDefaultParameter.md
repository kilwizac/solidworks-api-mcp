---
type: method
interface: ISheetMetalFeatureData
member: GetOverrideDefaultParameter
returns: System.Int32
docset: sldworksapi
deprecated: true
since_version: 2014 SP0
categories: [features]
---

# ISheetMetalFeatureData.GetOverrideDefaultParameter

Obsolete. Superseded by ISheetMetalFeatureData::GetOverrideDefaultParameter2.

## Signature

```csharp
System.Int32 GetOverrideDefaultParameter(out System.Boolean OverrideDefaultParameter)
```

## Parameters

- `OverrideDefaultParameter` (System.Boolean): True if the default parameters are overridden, false if not

## Return Value

Result code as defined in swSheetMetalModifierError_e

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## See Also

- `ISheetMetalFeatureData.SetOverrideDefaultParameter`
