---
type: method
interface: IAssemblyDoc
member: InsertDerivedPattern
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2003 SP4
categories: [assemblies, core, ui]
---

# IAssemblyDoc.InsertDerivedPattern

Obsolete. See IFeatureManager::CreateFeature and the Remarks in IDerivedPatternFeatureData.

## Signature

```csharp
System.Boolean InsertDerivedPattern()
```

## Return Value

True if the derived component from the selected pattern and seed components is created, false if not

## Remarks

Use IModelDocExtension::SelectByID2 to select the components, which must be ordered:
- seed component = 1
- pattern feature = 6

## Availability

SOLIDWORKS 2003 SP4, Revision Number 11.4

## Examples

- [Get Number of Instances Skipped in Driving Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Number_of_Instances_Skipped_in_Driving_Feature_Example_CSharp.htm)
- [Get Number of Instances Skipped in Driving Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Number_of_Instances_Skipped_in_Driving_Feature_Example_VBNET.htm)
- [Get Number of Instances Skipped in Driving Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Number_of_Instances_Skipped_in_Driving_Feature_Example_VB.htm)
