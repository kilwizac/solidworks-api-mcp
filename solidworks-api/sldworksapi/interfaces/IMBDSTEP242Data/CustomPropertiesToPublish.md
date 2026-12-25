---
type: property
interface: IMBDSTEP242Data
member: CustomPropertiesToPublish
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2025 SP3
categories: [documents]
readonly: false
---

# IMBDSTEP242Data.CustomPropertiesToPublish

Gets or sets the model's custom properties to export to the STEP 242 format.

## Signature

```csharp
System.Object CustomPropertiesToPublish {get; set;}
```

## Return Value

Array of custom properties

## Remarks

This property is valid only if IMBDSTEP242Data::PublishWithAllCustomProperties is set to false.

## Availability

SOLIDWORKS 2025 SP03, Revision Number 33.3

## Examples

See the IMBDSTEP242Data examples.
