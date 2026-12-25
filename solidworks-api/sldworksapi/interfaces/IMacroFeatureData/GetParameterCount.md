---
type: method
interface: IMacroFeatureData
member: GetParameterCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# IMacroFeatureData.GetParameterCount

Gets the number of user-defined parameters.

## Signature

```csharp
System.Int32 GetParameterCount()
```

## Return Value

Number of user-defined parameters

## Remarks

Call this method before calling IMacroFeatureData::IGetParameters to determine the size of the array for that method.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IMacroFeatureData.GetDoubleByName`
- `IMacroFeatureData.GetIntegerByName`
- `IMacroFeatureData.GetParameters`
- `IMacroFeatureData.ISetParameters`
- `IMacroFeatureData.SetDoubleByName`
- `IMacroFeatureData.SetIntegerByName`
- `IMacroFeatureData.SetParameters`
- `IMacroFeatureData.GetStringByName`
- `IMacroFeatureData.SetStringByName`
