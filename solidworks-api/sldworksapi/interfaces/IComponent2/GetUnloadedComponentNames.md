---
type: method
interface: IComponent2
member: GetUnloadedComponentNames
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [assemblies]
---

# IComponent2.GetUnloadedComponentNames

Gets the component's unloaded children components' path names, referenced configuration names, reasons why they are unloaded, document types, and names.

## Signature

```csharp
System.Object GetUnloadedComponentNames(out System.Object UnloadedComponentPathNames, out System.Object UnloadedComponentReferencedConfigurationNames, out System.Object ReasonForUnloadingComponents, out System.Object DocTypes)
```

## Parameters

- `UnloadedComponentPathNames` (System.Object): Array of children components' path names
- `UnloadedComponentReferencedConfigurationNames` (System.Object): Array of children components' referenced configuration names
- `ReasonForUnloadingComponents` (System.Object): Array indicating the reason each child component is unloaded as defined by swComponentLoadStatus_e
- `DocTypes` (System.Object): Array of document types as defined in swDocumentTypes_e

## Return Value

Array of children components' names

## Remarks

This method is useful when the assembly document was opened with Quick View/Selective open.

To get whether a component has hidden or suppressed children components, call IComponent2::HasUnloadedComponents.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `IComponent2.GetHiddenUnloadedChildrenCount`
- `IComponent2.HasUnloadedComponents`
- `IAssemblyDoc.GetUnloadedComponentNames`
- `IAssemblyDoc.HasUnloadedComponents`
