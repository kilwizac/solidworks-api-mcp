---
type: method
interface: IExplodeStep
member: SetComponents
returns: void
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [assemblies]
---

# IExplodeStep.SetComponents

Specifies the components of this explode step.

## Signature

```csharp
void SetComponents(System.Object Components)
```

## Parameters

- `Components` (System.Object): Array of components

## Remarks

Modifying components during editing of this regular explode step modifies the rotational axis if:
- the rotational axis was not provided during creation,

- and -

- the component to which it referred (the last component in the selection list) was removed during editing.

In that case, a rotational axis using the last selected component in the selection list is created.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## See Also

- `IExplodeStep.GetComponents`
