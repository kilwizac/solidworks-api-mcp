---
type: method
interface: IExplodeStep
member: GetComponent
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [assemblies]
---

# IExplodeStep.GetComponent

Gets the specified component in this explode step.

## Signature

```csharp
System.Object GetComponent(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): Index of a component in this explode step

## Return Value

Specified component in the explode step

## Remarks

Before calling this method, call IExplodeStep::GetNumOfComponents to get a valid value for Index.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `IExplodeStep.GetComponentName`
- `IExplodeStep.GetNumOfComponents`
- `IExplodeStep.IGetComponent`
- `IExplodeStep.GetComponents`
