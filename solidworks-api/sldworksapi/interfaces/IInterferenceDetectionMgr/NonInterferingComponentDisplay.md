---
type: property
interface: IInterferenceDetectionMgr
member: NonInterferingComponentDisplay
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [assemblies]
readonly: false
---

# IInterferenceDetectionMgr.NonInterferingComponentDisplay

Gets or sets the mode to display non-interfering components.

## Signature

```csharp
System.Int32 NonInterferingComponentDisplay {get; set;}
```

## Return Value

Mode to display non-interfering components as defined in swNonInterferingComponentDisplay_e

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Run Interference Detection (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Run_Interference_Detection_Example_CSharp.htm)
- [Run Interference Detection (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Run_Interference_Detection_Example_VBNET.htm)
- [Run Interference Detection (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Run_Interference_Detection_Example_VB.htm)

## See Also

- `IInterferenceDetectionMgr.GetInterferenceComponentCount`
- `IInterferenceDetectionMgr.GetInterferenceComponents`
- `IInterferenceDetectionMgr.IGetInterferenceComponents`
- `IInterferenceDetectionMgr.MakeInterferingPartsTransparent`
- `IInterferenceDetectionMgr.TreatSubAssembliesAsComponents`
- `IInterference.GetComponentCount`
- `IInterference.IGetComponents`
- `IInterference.Components`
