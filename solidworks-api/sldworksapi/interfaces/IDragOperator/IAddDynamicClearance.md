---
type: method
interface: IDragOperator
member: IAddDynamicClearance
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [assemblies]
---

# IDragOperator.IAddDynamicClearance

Adds a dynamic clearance detector.

## Signature

```csharp
System.Int32 IAddDynamicClearance(Component2 Comp1, Component2 Comp2, System.Double Value, System.Boolean AppendFlag, System.Boolean ShowDim)
```

## Parameters

- `Comp1` (Component2): First component of the clearance pair
- `Comp2` (Component2): Second component of the clearance pair
- `Value` (System.Double): Minimum clearance distance
- `AppendFlag` (System.Boolean): True appends the component to the list, false overwrites the list
- `ShowDim` (System.Boolean): True displays a dynamic reference dimension of the minimum clearance distance

## Return Value

Newly added clearance pair

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IDragOperator.AddDynamicClearance`
- `IDragOperator.DynamicClearanceEnabled`
