---
type: method
interface: IComponent2
member: GetHiddenUnloadedChildrenCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [assemblies]
---

# IComponent2.GetHiddenUnloadedChildrenCount

Gets the number of hidden children components of this component that were not loaded when an assembly was opened selectively.

## Signature

```csharp
System.Int32 GetHiddenUnloadedChildrenCount()
```

## Return Value

Number of hidden children components of this component that were not loaded when an assembly was opened selectively

## Remarks

You can open an assembly with all components hidden except those that you select. The selected components are loaded lightweight. All other components become hidden and are not loaded into memory. This method returns the number of unloaded hidden children of this component. This method does not return the number of suppressed unloaded children components. Call IComponent2::GetUnloadedComponentNames for that type of related information.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `ITreeControlItem`
- `IComponent2.HasUnloadedComponents`
