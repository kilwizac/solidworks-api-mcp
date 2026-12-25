---
type: method
interface: IAssemblyDoc
member: IGetComponents
returns: Component2
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.IGetComponents

Gets all of the components in the active configuration of this assembly.

## Signature

```csharp
Component2 IGetComponents(System.Boolean ToplevelOnly, System.Int32 Count)
```

## Parameters

- `ToplevelOnly` (System.Boolean): True to get only the number of components at the top level of the FeatureManager design tree, false to get the number of top level and all child components in the FeatureManager design tree
- `Count` (System.Int32): Number of components

## Return Value

- in-process, unmanaged C++: Pointer to an array of IComponent2

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Before using this method, use IAssemblyDoc::GetComponentCount to determine the size of the array to pass to this method.

The components returned by this method can be in any order. You should not rely on the order to indicate anything about children or parents. If the hierarchy and order are important, then use IModelDoc2::FirstFeature, IFeature::GetTypeName2, IFeature::GetSpecificFeature2, IComponent2::FirstFeature, and IFeature::GetNextFeature to retrieve your information.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.

## See Also

- `IComponent2.GetChildren`
- `IComponent2.GetParent`
- `IConfiguration.GetRootComponent3`
- `IConfiguration.IGetRootComponent2`
- `IConfigurationManager.ActiveConfiguration`
- `IAssemblyDoc.GetComponents`
- `IAssemblyDoc.GetComponentByID`
