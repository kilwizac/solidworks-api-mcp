---
type: method
interface: IRoutingSettings
member: GetFromToListHeaderDefinitions
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [documents]
---

# IRoutingSettings.GetFromToListHeaderDefinitions

Gets the headers from a routing from-to list.

## Signature

```csharp
System.Boolean GetFromToListHeaderDefinitions(out System.String WireNameHdr, out System.String FromRefHdr, out System.String FromPinHdr, out System.String FromPartnoHdr, out System.String ToRefHdr, out System.String ToPinHdr, out System.String ToPartnoHdr, out System.String CableNameHdr, out System.String CoreNameHdr, out System.String ColourHdr, out System.String WireSpecHdr, out System.String OtherAttribHdr)
```

## Parameters

- `WireNameHdr` (System.String): Wire name header
- `FromRefHdr` (System.String): "From" reference header
- `FromPinHdr` (System.String): "From" pin header
- `FromPartnoHdr` (System.String): "From" part number header
- `ToRefHdr` (System.String): "To" reference header
- `ToPinHdr` (System.String): "To" pin header
- `ToPartnoHdr` (System.String): "To" part number header
- `CableNameHdr` (System.String): Cable name header
- `CoreNameHdr` (System.String): Core name header
- `ColourHdr` (System.String): Color header
- `WireSpecHdr` (System.String): Wire specification header
- `OtherAttribHdr` (System.String): Miscellaneous header

## Return Value

True if successful, false if not

## Availability

SOLIDWORKS 2011 SP0 and later

## Examples

- [IRoutingSettings](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IRoutingSettings.html)

## See Also

- `IRoutingSettings.SetFromToListHeaderDefinitions`
