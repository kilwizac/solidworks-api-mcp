---
type: method
interface: IView3D
member: Activate
returns: void
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [drawings, ui]
---

# IView3D.Activate

Activates this 3D View.

## Signature

```csharp
void Activate(System.Boolean SaveLastState)
```

## Parameters

- `SaveLastState` (System.Boolean): True to back up the previous model state prior to activating this 3D View, false to not back up the previous model state prior to activating this 3D view

## Remarks

The model state includes the model's:
- active configuration
- display state
- explode, section, or Model Break view state
- view orientation, including pan and zoom

## Availability

SOLIDWORKS 2015 SP0 and later

## Examples

- [IView3D](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IView3D.html)

## See Also

- `IView3D.Deactivate`
