---
type: method
interface: IRoutingSettings
member: SetFromToListHeaderDefinitions
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [documents]
---

# IRoutingSettings.SetFromToListHeaderDefinitions

Sets the headers in a routing from-to list.

## Signature

```csharp
System.Boolean SetFromToListHeaderDefinitions(System.String WireNameHdr, System.String FromRefHdr, System.String FromPinHdr, System.String FromPartnoHdr, System.String ToRefHdr, System.String ToPinHdr, System.String ToPartnoHdr, System.String CableNameHdr, System.String CoreNameHdr, System.String ColourHdr, System.String WireSpecHdr, System.String OtherAttribHdr)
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

SOLIDWORKS 2011 FCS, Revision Number 19.0

## See Also

- `IRoutingSettings.GetFromToListHeaderDefinitions`
