---
type: property
interface: IInterferenceDetectionMgr
member: MakeInterferingPartsTransparent
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [assemblies, parts]
readonly: false
---

# IInterferenceDetectionMgr.MakeInterferingPartsTransparent

Gets or sets whether to display the components of the selected interference in transparent mode.

## Signature

```csharp
System.Boolean MakeInterferingPartsTransparent {get; set;}
```

## Return Value

True to make interfering parts transparent, false to not

## Remarks

Currently, the value set for this property:
- exists only while the InterferenceDetectionMgr object is in scope; i.e., setting this property is temporary.
- does not persist across SOLIDWORKS Design sessions.
- does not persist into the next invocation of interference detection in the user interface.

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
- `IInterferenceDetectionMgr.NonInterferingComponentDisplay`
- `IInterferenceDetectionMgr.TreatSubAssembliesAsComponents`
- `IInterference.GetComponentCount`
- `IInterference.IGetComponents`
- `IInterference.Components`
