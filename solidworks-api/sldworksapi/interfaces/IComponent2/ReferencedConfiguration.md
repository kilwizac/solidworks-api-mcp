---
type: property
interface: IComponent2
member: ReferencedConfiguration
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [assemblies]
readonly: false
---

# IComponent2.ReferencedConfiguration

Gets or sets the active configuration used by this component.

## Signature

```csharp
System.String ReferencedConfiguration {get; set;}
```

## Return Value

Name of the configuration

## Remarks

You can use this property to change the active configuration of:
- a pattern seed component.
- pattern instance components, but only when the pattern's ForceUseSeedConfiguration property is set to false.

When the configuration is changed, components might become suppressed or unsuppressed. This means that the array previously returned from IComponent2::GetChildren or IComponent2::IGetChildren becomes invalid. If an application is traversing an assembly and calls IComponent2::ReferencedConfiguration, then it should stop the traversal and start again by getting the assembly's IModelDoc2 and active configuration. The array previously returned from IComponent2::GetChildren or IComponent2::IGetChildren should be released before calling IComponent2::ReferencedConfiguration. To hold onto the changed component, you can perform an extra AddRef() on that component before freeing the array.

After changing the referenced configuration, you must call IModelDoc2::EditRebuild3 to display the changes.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Get Names of Bodies in Multibody Part (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Names_of_Bodies_in_MultiBody_Part_Example_VB.htm)
- [Get Transforms of Assembly Components (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Transforms_of_Assembly_Components_Example_VB.htm)
- [Change Referenced Configuration (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Referenced_Configuration_Example_VB.htm)
- [Traverse Assembly at Component and Feature Levels Using Recursion (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_Assembly_at_Component_and_Feature_Levels_Using_Recursion_Example_VB.htm)
- [Traverse Assembly at Component and Feature Levels Using Recursion (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_Assembly_at_Component_and_Feature_Levels_Using_Recursion_Example_VBNET.htm)
- [Traverse Assembly at Component and Feature Levels Using Recursion (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_Assembly_at_Component_and_Feature_Levels_Using_Recursion_Example_CSharp.htm)

## See Also

- `IAssemblyDoc.CompConfigProperties5`
- `IChainPatternFeatureData.ForceUseSeedConfiguration`
- `IDerivedPatternFeatureData.ForceUseSeedConfiguration`
- `ILocalCircularPatternFeatureData.ForceUseSeedConfiguration`
- `ILocalCurvePatternFeatureData.ForceUseSeedConfiguration`
- `ILocalLinearPatternFeatureData.ForceUseSeedConfiguration`
- `ILocalSketchPatternFeatureData.ForceUseSeedConfiguration`
- `IMirrorComponentFeatureData.ForceUseSeedConfiguration`
