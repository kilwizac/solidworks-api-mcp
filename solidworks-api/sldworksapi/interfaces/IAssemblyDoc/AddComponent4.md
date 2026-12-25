---
type: method
interface: IAssemblyDoc
member: AddComponent4
returns: Component2
docset: sldworksapi
deprecated: true
since_version: 2003 SP5
categories: [assemblies, core, ui]
---

# IAssemblyDoc.AddComponent4

Obsolete. Superseded by IAssemblyDoc::AddComponent5.

## Signature

```csharp
Component2 AddComponent4(System.String CompName, System.String ConfigName, System.Double X, System.Double Y, System.Double Z)
```

## Parameters

- `CompName` (System.String): Path name of a loaded part or assembly to add as a component (see Remarks)
- `ConfigName` (System.String): Name of the configuration from which to load the component (see Remarks)
- `X` (System.Double): X coordinate of the component center
- `Y` (System.Double): Y coordinate of the component center
- `Z` (System.Double): Z coordinate of the component center

## Return Value

IComponent2

## Remarks

The specified file must be loaded in memory. A file is loaded into memory when you load the file in your SOLIDWORKS Design session (ISldWorks::OpenDoc6) or open an assembly that already contains the file.

If configName is empty or specifies a configuration that does not exist, then the current configuration is used.

If you want to add the component at a position relative to the root component, use IComponent2::Transform2 to reposition the component immediately after calling this method. Or, you can use IAssemblyDoc::AddComponents or IAssemblyDoc::AddComponents2 to specify the transform when inserting a component, insert as many components as you want at once, and rotate and scale the component through the transform matrix.

IMPORTANT: The x, y, and z parameters of this method are relative to the bounding box of the component. Only use this method if you want to approximately position the component. Use IComponent2::Transform2 if you want to more precisely position the component.

## Availability

SOLIDWORKS 2003 SP5, Revision Number 11.5

## Examples

- [Add Component and Mate (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Component_and_Mate_Example_CPlusPlus_COM.htm)

## See Also

- `IAssemblyDoc.InsertEnvelope`
- `IAssemblyDoc.ReplaceComponents`
