---
type: method
interface: IAssemblyDoc
member: SetIsolateVisibility
returns: void
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.SetIsolateVisibility

Sets the display characteristics of all of the components not selected to isolate.

## Signature

```csharp
void SetIsolateVisibility(System.Int32 Option)
```

## Parameters

- `Option` (System.Int32): Display characteristics of all of the components not selected to isolate as defined in swIsolateVisibility_e

## Remarks

Before you exit isolate, you can save the display characteristics to a new display state, which you can access from the ConfigurationManager. If you do not save before exiting isolate, then the display returns to its original state.

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Isolate Component (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Isolate_Component_Example_CSharp.htm)
- [Isolate Component (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Isolate_Component_Example_VBNET.htm)
- [Isolate Component (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Isolate_Component_Example_VB.htm)
