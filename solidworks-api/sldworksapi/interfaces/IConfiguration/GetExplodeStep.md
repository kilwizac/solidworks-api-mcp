---
type: method
interface: IConfiguration
member: GetExplodeStep
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents]
---

# IConfiguration.GetExplodeStep

Gets the specified explode step in this configuration's explode step sequence.

## Signature

```csharp
System.Object GetExplodeStep(System.Int32 ExplodeStepIndex)
```

## Parameters

- `ExplodeStepIndex` (System.Int32): Index of the explode step in the explode step sequence

## Return Value

Explode step

## Remarks

Before calling this method, call IConfiguration::GetNumberOfExplodeSteps to get the number of explode steps in the explode step sequence.

## Availability

SOLIDWORKS 2001 SP0 and later

## Examples

- [IExplodeStep](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IExplodeStep.html)
- [Get Explode Step (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Explode_Step_Example_CSharp.htm)
- [Get Explode Step (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Explode_Step_Example_VBNET.htm)
- [Get Explode Step (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Explode_Step_Example_VB.htm)

## See Also

- `IConfiguration.AddExplodeStep`
- `IConfiguration.DeleteExplodeStep`
- `IConfiguration.IGetExplodeStep`
- `IConfiguration.IAddExplodeStep`
- `IConfiguration.AddRadialExplodeStep`
