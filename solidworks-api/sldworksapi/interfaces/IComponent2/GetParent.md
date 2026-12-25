---
type: method
interface: IComponent2
member: GetParent
returns: Component2
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP5
categories: [assemblies]
---

# IComponent2.GetParent

Gets the parent component.

## Signature

```csharp
Component2 GetParent()
```

## Return Value

Parent component

## Remarks

If the component is the root component or a top-level component, then this method returns NULL.

## Availability

SOLIDWORKS 2001Plus SP5, Revision Number 10.5

## Examples

- [Get Parent Component (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Parent_Component_Example_VB.htm)
- [Show Selected Components Only (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Only_Show_Selected_Components_Example_VB.htm)

## See Also

- `IAssemblyDoc.GetComponentCount`
- `IAssemblyDoc.GetComponents`
- `IComponent2.GetChildren`
- `IComponent2.IGetChildren`
- `IConfiguration.GetRootComponent3`
- `IConfiguration.IGetRootComponent2`
- `IConfigurationManager.ActiveConfiguration`
