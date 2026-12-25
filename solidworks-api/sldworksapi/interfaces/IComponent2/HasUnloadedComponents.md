---
type: method
interface: IComponent2
member: HasUnloadedComponents
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [assemblies]
---

# IComponent2.HasUnloadedComponents

Gets whether this component has hidden or suppressed unloaded children components.

## Signature

```csharp
System.Boolean HasUnloadedComponents()
```

## Return Value

True if this component has hidden or suppressed unloaded children components, false if not

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `IComponent2.GetUnloadedComponentNames`
- `IComponent2.GetHiddenUnloadedChildrenCount`
- `IAssemblyDoc.HasUnloadedComponents`
