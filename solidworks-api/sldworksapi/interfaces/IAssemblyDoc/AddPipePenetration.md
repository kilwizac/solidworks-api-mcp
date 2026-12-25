---
type: method
interface: IAssemblyDoc
member: AddPipePenetration
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [assemblies, core, ui]
---

# IAssemblyDoc.AddPipePenetration

Penetrates the adjacent fitting or pipe with the pipe that ends at the selected sketch point.

## Signature

```csharp
System.Int32 AddPipePenetration()
```

## Return Value

Indicates the success or failure of the operation as defined in swPipingPenetrationStatus_e

## Remarks

If the routing DLL is not available, then COM returns ITF_E_ROUTINGNOTLOADED.

## Availability

SOLIDWORKS 99, datecode 1999207

## See Also

- `IAssemblyDoc.AddPipingFitting`
