---
type: method
interface: IAssemblyDoc
member: GetEditTargetComponent
returns: Component2
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.GetEditTargetComponent

Gets the component that is currently being edited.

## Signature

```csharp
Component2 GetEditTargetComponent()
```

## Return Value

IComponent2 being edited

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14

## Examples

- [Reorganize Components (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Reorganize_Components_Example_VB.htm)

## See Also

- `IAssemblyDoc.GetEditTarget`
- `IAssemblyDoc.IGetEditTarget`
- `IModelDoc2.IsEditingSelf`
