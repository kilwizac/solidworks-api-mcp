---
type: method
interface: IInterferenceDetectionMgr
member: GetComponentsAndTransforms
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [assemblies]
---

# IInterferenceDetectionMgr.GetComponentsAndTransforms

Gets the interfering components and their transforms.

## Signature

```csharp
System.Boolean GetComponentsAndTransforms(out System.Object ComponentList, out System.Object TransformList)
```

## Parameters

- `ComponentList` (System.Object): Array of interfering components
- `TransformList` (System.Object): Array of transforms

## Return Value

True if successful, false if not

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Run Interference Detection (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Run_Interference_Detection_Example_VB.htm)
- [Run Interference Detection (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Run_Interference_Detection_Example_VBNET.htm)
- [Run Interference Detection (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Run_Interference_Detection_Example_CSharp.htm)

## See Also

- `IInterferenceDetectionMgr.SetComponentsAndTransforms`
