---
type: property
interface: ISimpleFilletFeatureData2
member: TrimAndAttachSurfaces
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [features]
readonly: false
---

# ISimpleFilletFeatureData2.TrimAndAttachSurfaces

Gets or sets the Trim surfaces option for surface face fillets.

## Signature

```csharp
System.Int32 TrimAndAttachSurfaces {get; set;}
```

## Return Value

- 0 = Trim and attach (trims the filleted face and knits the surfaces into one surface body)

- 1 = Don't trim or attach (adds a new fillet surface, but does not trim the faces or knit the surfaces)

- -1 = Not applicable

## Availability

SOLIDWORKS 2008 SP0 and later

## Examples

- [ISimpleFilletFeatureData2](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.ISimpleHoleFeatureData2.html)
