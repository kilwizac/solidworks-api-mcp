---
type: method
interface: IExplodeStep
member: GetComponentName
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [assemblies]
---

# IExplodeStep.GetComponentName

Gets the name of the specified component in this explode step.

## Signature

```csharp
System.String GetComponentName(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): Index of the component in this explode step

## Return Value

Name of the component

## Remarks

Before calling this method, call IExplodeStep::GetNumOfComponents to get a valid value for Index.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `IExplodeStep.GetComponents`
