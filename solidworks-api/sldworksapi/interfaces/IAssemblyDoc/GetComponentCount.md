---
type: method
interface: IAssemblyDoc
member: GetComponentCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.GetComponentCount

Gets the number of components in the active configuration of this assembly.

## Signature

```csharp
System.Int32 GetComponentCount(System.Boolean ToplevelOnly)
```

## Parameters

- `ToplevelOnly` (System.Boolean): True to get only the number of components at the top level of the FeatureManager design tree, false to get the number of top level and all child components in the FeatureManager design tree

## Return Value

Number of components

## Remarks

Use this method before using IAssemblyDoc::IGetComponents to determine the size of the array to pass into that method.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14

## See Also

- `IComponent2.GetChildren`
- `IComponent2.GetParent`
- `IConfiguration.GetRootComponent3`
- `IConfiguration.IGetRootComponent2`
- `IConfigurationManager.AddConfiguration`
