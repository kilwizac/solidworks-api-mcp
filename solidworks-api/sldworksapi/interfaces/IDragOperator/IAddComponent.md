---
type: method
interface: IDragOperator
member: IAddComponent
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [assemblies]
---

# IDragOperator.IAddComponent

Adds a component to the list of components to drag.

## Signature

```csharp
System.Boolean IAddComponent(Component2 PComp, System.Boolean AppendFlag)
```

## Parameters

- `PComp` (Component2): Component to add to the list
- `AppendFlag` (System.Boolean): True to append the component to the list, false to clear the list before adding the component

## Return Value

True if successful, false for failure; fixed components always return false (see Remarks)

## Remarks

Components that are constrained via mates are not considered fixed.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IDragOperator.AddComponent`
