---
type: interface
interface: IThreadFeatureData
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features]
---

# IThreadFeatureData

Allows access to a thread feature.

## Remarks

This interface:
- Accesses the feature data for a thread created either inside a cylindrical hole or around a cylindrical rod.
- Is functionally similar to the Thread PropertyManager in the SOLIDWORKS Design user interface.

To create a Thread feature, see Thread Features and ThreadFeatureData Objects.

For more information, see the Thread PropertyManager topic in the SOLIDWORKS Design user-interface help.

## Availability

Listed as new in SOLIDWORKS 2018 SP0 by the release notes.

## Examples

- [Create a Thread Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_a_Thread_Feature_Example_VB.htm)
- [Create a Thread Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_a_Thread_Feature_Example_VBNET.htm)
- [Create a Thread Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_a_Thread_Feature_Example_CSharp.htm)

## See Also

- `IFeatureManager.CreateFeature`

## Accessors

- `IFeature.GetDefinition`
- `IFeature.IGetDefinition`
- `IFeatureManager.CreateDefinition`
