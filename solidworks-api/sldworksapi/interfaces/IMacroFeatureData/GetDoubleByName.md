---
type: method
interface: IMacroFeatureData
member: GetDoubleByName
returns: void
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# IMacroFeatureData.GetDoubleByName

Gets a double value by parameter name.

## Signature

```csharp
void GetDoubleByName(System.String ParamName, out System.Double ParamValue)
```

## Parameters

- `ParamName` (System.String): Name of the parameter
- `ParamValue` (System.Double): Double value

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IMacroFeatureData.SetDoubleByName`
- `IMacroFeatureData.GetIntegerByName`
- `IMacroFeatureData.GetParameterCount`
- `IMacroFeatureData.GetParameters`
- `IMacroFeatureData.IGetParameters`
- `IMacroFeatureData.ISetParameters`
- `IMacroFeatureData.SetIntegerByName`
- `IMacroFeatureData.SetParameters`
- `IMacroFeatureData.GetStringByName`
- `IMacroFeatureData.SetStringByName`
