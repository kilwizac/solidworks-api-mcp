---
type: property
interface: IInterference
member: Components
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [assemblies]
readonly: true
---

# IInterference.Components

Gets the components that interfere with each other.

## Signature

```csharp
System.Object Components {get;}
```

## Return Value

Array of the components that interfere with each other

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Run Interference Detection (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Run_Interference_Detection_Example_CSharp.htm)
- [Run Interference Detection (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Run_Interference_Detection_Example_VBNET.htm)
- [Run Interference Detection (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Run_Interference_Detection_Example_VB.htm)

## See Also

- `IInterference.GetComponentCount`
- `IInterference.IGetComponents`
- `IInterferenceDetectionMgr.GetInterferenceComponentCount`
- `IInterferenceDetectionMgr.GetInterferenceComponents`
- `IInterferenceDetectionMgr.IGetInterferenceComponents`
- `IInterferenceDetectionMgr.MakeInterferingPartsTransparent`
- `IInterferenceDetectionMgr.NonInterferingComponentDisplay`
- `IInterferenceDetectionMgr.TreatSubAssembliesAsComponents`
