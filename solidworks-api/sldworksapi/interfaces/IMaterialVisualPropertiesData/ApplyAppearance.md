---
type: property
interface: IMaterialVisualPropertiesData
member: ApplyAppearance
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2013 SP0
categories: [ui]
readonly: false
---

# IMaterialVisualPropertiesData.ApplyAppearance

Gets or sets whether to apply the appearance of material.

## Signature

```csharp
System.Boolean ApplyAppearance {get; set;}
```

## Return Value

True to apply the appearance of material, false to not (see Remarks)

## Remarks

| If this property is... | Then... |
|---|---|
| False | There is no change in the appearance of the body when material is changed. |
| True | The appearance of the body changes when material is changed. |

## Availability

SOLIDWORKS 2013 SP0 and later

## Examples

- [IMaterialVisualPropertiesData](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IMaterialVisualPropertiesData.html)
